export default function BackgroundBlobs() {
    return (
        <div className="fixed inset-0 overflow-hidden -z-10">

            <div className="absolute top-[-150px] left-[-100px] w-[400px] h-[400px] bg-pink-300/30 blur-3xl rounded-full floating" />

            <div className="absolute bottom-[-200px] right-[-100px] w-[450px] h-[450px] bg-purple-300/30 blur-3xl rounded-full floating" />

            <div className="absolute top-[40%] left-[35%] w-[250px] h-[250px] bg-rose-200/20 blur-3xl rounded-full floating" />

        </div>
    );
}