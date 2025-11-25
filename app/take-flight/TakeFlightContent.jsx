'use client';

export default function TakeFlightContent() {
    return (
        <div className="take-flight-page">
            <style jsx global>{`
                .take-flight-page {
                    --tf-blue: #1749ff;
                    --tf-red: #ff3b3b;
                    --tf-light: #f6f7ff;
                    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
                    margin: -2rem -1.5rem;
                    background: var(--tf-light);
                    color: #222;
                    line-height: 1.5;
                    min-height: 100vh;
                }

                @media (min-width: 640px) {
                    .take-flight-page {
                        margin: -2rem -3rem;
                    }
                }

                .tf-header {
                    text-align: center;
                    padding: 40px 20px 30px;
                    background: linear-gradient(135deg, rgba(23,73,255,0.15), rgba(255,59,59,0.15));
                    border-bottom: 3px solid rgba(23,73,255,0.15);
                }

                .tf-header h1 {
                    margin: 0 0 10px;
                    font-size: 2rem;
                    color: #222;
                }

                .tf-header p {
                    margin: 0 0 20px;
                    font-size: 1rem;
                    max-width: 560px;
                    margin-left: auto;
                    margin-right: auto;
                }

                .tf-tagline {
                    font-weight: 600;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    font-size: 0.8rem;
                    margin-bottom: 8px;
                    color: var(--tf-blue);
                }

                .tf-flags {
                    font-size: 0.9rem;
                    margin-bottom: 10px;
                    opacity: 0.9;
                }

                .tf-btn {
                    display: inline-block;
                    padding: 10px 22px;
                    border-radius: 999px;
                    text-decoration: none;
                    font-size: 0.95rem;
                    border: none;
                    background: var(--tf-blue);
                    color: white;
                    font-weight: 600;
                }

                .tf-btn:hover {
                    opacity: 0.9;
                }

                .tf-main {
                    max-width: 900px;
                    margin: 0 auto;
                    padding: 24px 16px 40px;
                }

                .tf-section {
                    background: white;
                    border-radius: 14px;
                    padding: 18px 18px 16px;
                    margin-bottom: 16px;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.04);
                }

                .tf-section h2 {
                    margin-top: 0;
                    font-size: 1.2rem;
                    color: #222;
                }

                .tf-section p {
                    color: #444;
                }

                .tf-pill {
                    display: inline-block;
                    font-size: 0.75rem;
                    text-transform: uppercase;
                    letter-spacing: 0.06em;
                    padding: 4px 10px;
                    border-radius: 999px;
                    background: rgba(23,73,255,0.1);
                    color: var(--tf-blue);
                    margin-bottom: 6px;
                    font-weight: 600;
                }

                .tf-pill.red {
                    background: rgba(255,59,59,0.1);
                    color: var(--tf-red);
                }

                .tf-section ul {
                    padding-left: 18px;
                    margin: 8px 0 0;
                    font-size: 0.95rem;
                    color: #444;
                }

                .tf-section li {
                    margin-bottom: 4px;
                }

                .tf-footer {
                    text-align: center;
                    font-size: 0.8rem;
                    padding: 18px 10px 26px;
                    color: #777;
                }

                @media (min-width: 768px) {
                    .tf-header h1 {
                        font-size: 2.4rem;
                    }
                    .tf-main {
                        padding: 32px 24px 50px;
                    }
                }
            `}</style>

            <header className="tf-header">
                <div className="tf-tagline">Pilot Concept · Gymnast Exchange</div>
                <div className="tf-flags">USA · China</div>
                <h1>The Take Flight Program</h1>
                <p>
                    An international exchange that pairs young gymnasts in the USA and China
                    for a 6-month virtual partnership followed by a 1-month in-person training
                    experience with billeting families.
                </p>
                <a href="#phases" className="tf-btn">View the Two-Phase Journey</a>
            </header>

            <main className="tf-main">
                <section id="phases" className="tf-section">
                    <span className="tf-pill">Phase 1 · Months 1–6</span>
                    <h2>Virtual Partner Exchange</h2>
                    <p>
                        Each gymnast is paired 1:1 with a partner abroad (USA ↔ China) to build
                        trust, share training, and learn about each other's culture before they ever get on a plane.
                    </p>
                    <ul>
                        <li>Weekly video calls or messages with their partner</li>
                        <li>Share training logs, skills, conditioning, and recovery routines</li>
                        <li>Cultural prompts: school life, holidays, food, family traditions</li>
                    </ul>
                </section>

                <section className="tf-section">
                    <span className="tf-pill red">Phase 2 · Month 7</span>
                    <h2>In-Person Training Immersion</h2>
                    <p>
                        After six months online, gymnasts travel to their partner's club for a
                        month of on-floor collaboration and real cultural immersion.
                    </p>
                    <ul>
                        <li>Train daily in their partner's gym with local coaches</li>
                        <li>Live with billeting families or supervised local residences</li>
                        <li>Experience language, food, and daily life in a new environment</li>
                    </ul>
                </section>

                <section className="tf-section">
                    <span className="tf-pill">Why It Matters</span>
                    <h2>More Than Just New Skills</h2>
                    <ul>
                        <li>Builds empathy, resilience, and cross-cultural understanding</li>
                        <li>Supports athlete wellbeing through real relationships, not just results</li>
                        <li>Gives young gymnasts global exposure while keeping their home identity</li>
                        <li>Creates long-term connections between clubs, families, and federations</li>
                    </ul>
                </section>
            </main>

            <footer className="tf-footer">
                The Take Flight Program · Concept demo for judges and partners
            </footer>
        </div>
    );
}
