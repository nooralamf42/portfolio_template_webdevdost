import Image from "next/image";

export default function NotFound() {
    return (
        <div className="grid place-content-center">
            <Image src="/not-found.svg" alt="Not Found" width={800} height={800} />
        </div>
    );
}