import { useEffect, useState } from "react";

const getSize = (element) => ({
  height: element?.clientHeight ?? 0,
  width: element?.clientWidth - 12 ?? 0,
});

export const useElementSize = (element) => {
  const [size, setSize] = useState(() => getSize(element));

  useEffect(() => {
    if (!element) return undefined;
    const update = () => setSize(getSize(element));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);

  return size;
};
