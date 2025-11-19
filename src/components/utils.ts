export function getCurrentTimeString() {
  const now = new Date();

  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  const ms = String(now.getMilliseconds()).padStart(3, "0");

  return `${h}:${m}:${s}.${ms}`;
}

export function toggleId(currentList: string[] | undefined, id: string) {
  if (!currentList?.length) {
    return [id];
  }

  const newList = currentList.filter((i) => i !== id);
  if (newList.length == currentList.length) {
    newList.push(id);
  }

  if (newList.length === 0) {
    return undefined;
  }

  return newList;
}

export function waitFor<R>(result: R, amount: number): Promise<R> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(result), amount);
  });
}
