import Content from "./content";

export default function Home() {
  return (
    <div className="min-h-screen max-h-screen bg-[url(/bg-floral.png)] bg-cover bg-center bg-no-repeat sm:bg-[#f7f7f7] flex items-center justify-center">
      <div className="w-[calc(100vw-100px)] sm:w-[calc(100vw-400px)] max-h-[calc(100vh-140px)] overflow-auto no-scrollbar">
        <Content />
      </div>
    </div>
  );
}
