import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SingalilaPage() {
    return (
        <div className="min-h-screen bg-stone-bg">
            <Navbar />

            <main>
                <section
                    id="story"
                    className="relative w-full h-[70vh] min-h-[500px] mt-20 overflow-hidden"
                >
                    <img
                        src="/mountain-bg.webp"
                        alt="Singalila Mountain Landscape"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </section>
            </main>

            <Footer />
        </div>
    );
}