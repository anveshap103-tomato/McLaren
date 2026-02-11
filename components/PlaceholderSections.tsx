export function SpecsGrid() {
    return (
        <section className="py-24 px-8 md:px-24 border-t border-white/10">
            <h3 className="text-4xl font-orbitron mb-12">Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 border border-white/10 hover:border-pagani-gold transition-colors">
                    <h4 className="text-pagani-gold font-rajdhani uppercase tracking-widest text-sm">Top Speed</h4>
                    <p className="text-3xl font-orbitron mt-2">250 MPH</p>
                </div>
                <div className="p-6 border border-white/10 hover:border-pagani-gold transition-colors">
                    <h4 className="text-pagani-gold font-rajdhani uppercase tracking-widest text-sm">0-186 MPH</h4>
                    <p className="text-3xl font-orbitron mt-2">12.8 Seconds</p>
                </div>
                <div className="p-6 border border-white/10 hover:border-pagani-gold transition-colors">
                    <h4 className="text-pagani-gold font-rajdhani uppercase tracking-widest text-sm">Weight</h4>
                    <p className="text-3xl font-orbitron mt-2">1,430 KG</p>
                </div>
            </div>
        </section>
    )
}

export function Features() {
    return (
        <section className="py-24 px-8 md:px-24 bg-carbon-gray/50">
            <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1">
                    <h3 className="text-4xl font-orbitron mb-6">Bespoke Customization</h3>
                    <p className="text-gray-300 font-rajdhani text-lg leading-relaxed">
                        Every Speedtail is a unique masterpiece, tailored to the exact specifications of its owner.
                        From the carbon fibre weave to the leather stitching, no detail is overlooked.
                    </p>
                </div>
                <div className="flex-1 h-64 w-full bg-white/5 flex items-center justify-center border border-white/10">
                    <span className="font-rajdhani text-white/30 tracking-widest">FEATURE IMAGE</span>
                </div>
            </div>
        </section>
    )
}

export function Footer() {
    return (
        <footer className="py-12 px-8 md:px-24 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-rajdhani">
            <p>&copy; 2026 McLaren Automotive Limited. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-pagani-gold transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-pagani-gold transition-colors">Terms of Use</a>
                <a href="#" className="hover:text-pagani-gold transition-colors">Contact</a>
            </div>
        </footer>
    )
}
