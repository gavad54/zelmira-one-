"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import "../prompt-studio/prompt-studio.css";

type TenantOption = { id: string; name: string };
type Conversation = { id: string; title: string | null; updatedAt: string };
type ConversationMessage = {
  id: string;
  role: "USER" | "ASSISTANT" | "SYSTEM";
  content: string;
  createdAt: string;
};

export default function DanaWorkspacePage() {
  const [tenants, setTenants] = useState<TenantOption[]>([]);
  const [tenantId, setTenantId] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [conversationId, setConversationId] = useState("");
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    fetch("/api/tenants").then(r => r.ok ? r.json() : Promise.reject())
      .then(data => {
        const items = Array.isArray(data.tenants) ? data.tenants : [];
        setTenants(items);
        if (items[0]?.id) setTenantId(items[0].id);
      }).catch(() => setError("برای استفاده از دانا، ابتدا وارد یک فضای کاری معتبر شوید."));
  }, []);

  useEffect(() => {
    if (!tenantId) {
      setConversations([]);
      setConversationId("");
      setMessages([]);
      return;
    }
    let active = true;
    setMessages([]);
    fetch("/api/tenants/" + encodeURIComponent(tenantId) + "/conversations?limit=50")
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => {
        if (!active) return;
        const items = Array.isArray(data.conversations) ? data.conversations : [];
        setConversations(items);
        setConversationId(current => items.some((item: Conversation) => item.id === current) ? current : (items[0]?.id ?? ""));
      })
      .catch(() => {
        if (active) setError("فهرست گفتگوهای این فضای کاری در دسترس نیست.");
      });
    return () => { active = false; };
  }, [tenantId]);

  useEffect(() => {
    if (!tenantId || !conversationId) {
      setMessages([]);
      return;
    }
    let active = true;
    fetch("/api/tenants/" + encodeURIComponent(tenantId) + "/conversations/" + encodeURIComponent(conversationId) + "/messages?limit=100")
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => { if (active) setMessages(Array.isArray(data.messages) ? data.messages : []); })
      .catch(() => { if (active) setError("پیام‌های گفتگو بارگذاری نشدند."); });
    return () => { active = false; };
  }, [tenantId, conversationId]);

  async function createConversation() {
    if (!tenantId || busy) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/tenants/" + encodeURIComponent(tenantId) + "/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "گفتگوی جدید" })
      });
      const data = await response.json();
      if (response.status === 401) { window.location.assign("/login"); return; }
      if (!response.ok || !data.conversation?.id) throw new Error("ساخت گفتگوی جدید انجام نشد.");
      const created = data.conversation as Conversation;
      setConversations(items => [created, ...items]);
      setConversationId(created.id);
      setMessages([]);
      setNotice("گفتگوی جدید در همین فضای کاری ساخته شد.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ساخت گفتگو ناموفق بود.");
    } finally { setBusy(false); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tenantId || busy || prompt.trim().length < 2) return;
    setBusy(true); setError(""); setNotice("");
    try {
      let activeConversationId = conversationId;
      if (!activeConversationId) {
        const createResponse = await fetch("/api/tenants/" + encodeURIComponent(tenantId) + "/conversations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: prompt.trim().slice(0, 80) })
        });
        const createdData = await createResponse.json();
        if (createResponse.status === 401) { window.location.assign("/login"); return; }
        if (!createResponse.ok || !createdData.conversation?.id) throw new Error("پیش از ارسال درخواست، ساخت گفتگو ناموفق بود.");
        activeConversationId = createdData.conversation.id;
        setConversationId(activeConversationId);
        setConversations(items => [createdData.conversation, ...items]);
      }

      const response = await fetch("/api/dana/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim(), tenantId, conversationId: activeConversationId })
      });
      const data = await response.json();
      if (response.status === 401) { window.location.assign("/login"); return; }
      if (!response.ok) {
        throw new Error(data.error === "provider_not_configured"
          ? "اتصال موتور هوش مصنوعی هنوز در تنظیمات امن سرور پیکربندی نشده است."
          : data.error === "rate_limited"
            ? "محدودیت موقت درخواست فعال است؛ کمی بعد دوباره تلاش کنید."
            : "پاسخی دریافت نشد؛ ورودی یا سرویس را بررسی کنید.");
      }
      setPrompt("");
      setNotice("پاسخ تولید و در تاریخچه همین گفتگو ذخیره شد.");
      const historyResponse = await fetch("/api/tenants/" + encodeURIComponent(tenantId) + "/conversations/" + encodeURIComponent(activeConversationId) + "/messages?limit=100");
      if (historyResponse.ok) {
        const historyData = await historyResponse.json();
        setMessages(Array.isArray(historyData.messages) ? historyData.messages : []);
      }
      setConversations(items => items.map(item => item.id === activeConversationId
        ? { ...item, updatedAt: data.createdAt }
        : item).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارتباط با سرویس برقرار نشد.");
    } finally { setBusy(false); }
  }

  return (
    <main className="page-shell" dir="rtl">
      <header className="topbar">
        <Link className="brand" href="/"><span className="brand-mark">V</span><span><strong>وایرو</strong><small>VAYRO · DANA</small></span></Link>
        <Link className="secondary-action" href="/dana/prompt-studio">استودیوی پرامپت</Link>
      </header>
      <section className="prompt-hero">
        <span className="eyebrow">DANA · INTERNAL AI COMMAND CENTER</span>
        <h1>فضای کار هوشمند دانا</h1>
        <p>گفتگوهای مستقل در محدوده فضای کاری انتخاب‌شده؛ با کنترل دسترسی و ثبت تاریخچه.</p>
        <div className="prompt-disclosure">دانا قابلیت داخلی VAYRO است. اتصال مدل فقط از تنظیمات امن سرور انجام می‌شود. تا زمان راه‌اندازی دفترکل اعتبار و سیاست نگهداری، صورتحساب‌گذاری تجاری فعال نیست.</div>
      </section>
      <section className="prompt-layout">
        <form className="prompt-form" onSubmit={submit}>
          <label>فضای کاری
            <select value={tenantId} onChange={event => { setTenantId(event.target.value); setConversationId(""); }} required disabled={!tenants.length || busy}>
              {tenants.map(tenant => <option key={tenant.id} value={tenant.id}>{tenant.name}</option>)}
            </select>
          </label>
          <div className="conversation-toolbar">
            <label>گفتگو
              <select value={conversationId} onChange={event => setConversationId(event.target.value)} disabled={!conversations.length || busy}>
                {conversations.map(conversation => <option key={conversation.id} value={conversation.id}>{conversation.title || "گفتگوی بدون عنوان"}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => void createConversation()} disabled={!tenantId || busy}>گفتگوی جدید</button>
          </div>
          <label>درخواست شما<textarea value={prompt} onChange={event => setPrompt(event.target.value)} required minLength={2} maxLength={12000} rows={8} placeholder="درخواست، مسئله یا متن موردنظر را بنویسید..." /></label>
          <button type="submit" disabled={busy || !tenantId || prompt.trim().length < 2}>{busy ? "در حال پردازش..." : "ارسال به دانا"}</button>
          {notice && <p className="owner-notice" role="status">{notice}</p>}
          {error && <p className="prompt-error" role="alert">{error}</p>}
        </form>
        <section className="prompt-result" aria-labelledby="dana-history-title">
          <h2 id="dana-history-title">تاریخچه گفتگو</h2>
          {!messages.length ? <p className="prompt-placeholder">برای این گفتگو هنوز پیامی ثبت نشده است.</p> : (
            <ol className="dana-message-list">
              {messages.map(message => (
                <li key={message.id} data-role={message.role.toLowerCase()}>
                  <strong>{message.role === "USER" ? "شما" : message.role === "ASSISTANT" ? "دانا" : "سیستم"}</strong>
                  <p style={{ whiteSpace: "pre-wrap" }}>{message.content}</p>
                  <small>{new Date(message.createdAt).toLocaleString("fa-IR")}</small>
                </li>
              ))}
            </ol>
          )}
        </section>
      </section>
      <section className="prompt-result" aria-label="گفتگوهای فضای کاری">
        <h2>گفتگوهای اخیر</h2>
        {!conversations.length ? <p className="prompt-placeholder">هنوز گفتگویی ساخته نشده است.</p> : (
          <ul>{conversations.map(conversation => (
            <li key={conversation.id}>
              <button type="button" onClick={() => setConversationId(conversation.id)} disabled={busy || conversation.id === conversationId}>
                {conversation.title || "گفتگوی بدون عنوان"}
              </button>
              <small>{new Date(conversation.updatedAt).toLocaleString("fa-IR")}</small>
            </li>
          ))}</ul>
        )}
      </section>
    </main>
  );
}
