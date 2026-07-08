import Hero from "../components/Hero";
import About from "../components/About";
import Levels from "../components/Levels";
import Programs from "../components/Programs";
import Services from "../components/Services";

export default function HomePage() {
    return (
        <>
            <Hero />
            <About />
            <Levels />
            <Services />
        </>
    );
}