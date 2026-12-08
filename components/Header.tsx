import Link from "next/link";

export default function Header() {
    console.log("Header rendering");

    return (
    <main className="p-2 bg-gray-300 flex justify-between">
        <h1 className="font-semibold text-[24px]">Mummy, Vampire, Ghost!</h1>
        <Link className="border p-1 hover:bg-gray-200" href="/rules">How To Play</Link>
    </main>
    )
}