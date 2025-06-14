export default function LoadingBar() {
  return (
    <div className="w-[40vw] h-[3px] bg-[image:var(--lr-gradient)] rounded relative overflow-hidden">
      <div className="w-[40%] h-full bg-[#3bf60d] shadow-[0_0_5px_rgb(0,255,0)] animate-loading-bar"></div>
    </div>
  );
}
