import Header from "@/components/Header"
import Scoreboard from "@/components/Scoreboard";


export default function Home() {
  console.log("Page rendering");

  return (
    <main className="">
      <Header />
      <Scoreboard />
      <div className="flex flex-col sm:flex-row items-center sm:justify-evenly">
        <img className="w-40 h-40" src="ghost.png"></img>
        <img className="w-50 h-40" src="vampire.png"></img>
        <img  className="w-30 h-40" src="mummy.png"></img>
      </div>
    </main>
  );
}
