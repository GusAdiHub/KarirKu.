export function schedulePreview(
  render: () => Promise<Blob>,
  onResult: (blob: Blob) => void,
  onError: () => void,
) {
  let current = true;
  const timer = setTimeout(async () => {
    try {
      const blob = await render();
      if (current) onResult(blob);
    } catch {
      if (current) onError();
    }
  }, 350);

  return () => {
    current = false;
    clearTimeout(timer);
  };
}
