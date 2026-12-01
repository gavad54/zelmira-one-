/** Promise-based delay that is cancelled immediately when a worker is shutting down. */
export function sleepAbortable(ms, signal) {
  if (!Number.isSafeInteger(ms) || ms < 0) throw new RangeError("SLEEP_DURATION_INVALID");

  return new Promise(resolve => {
    if (signal?.aborted) {
      resolve();
      return;
    }

    let timer;
    const finish = () => {
      if (timer !== undefined) clearTimeout(timer);
      signal?.removeEventListener("abort", finish);
      resolve();
    };

    timer = setTimeout(finish, ms);
    signal?.addEventListener("abort", finish, { once: true });
  });
}
