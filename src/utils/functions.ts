export const textSlicer = (txt:string, max:number = 15) => {
  return txt.length >= max ? `${txt.split(" ").slice(0, max).join(" ")}...` : txt;
};
