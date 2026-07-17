import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getBookBySlug } from "@/lib/actions/book.actions";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mic, MicOff } from "lucide-react";
import { getVoice } from "@/lib/utils";

const BookDetailsPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    const result = await getBookBySlug(slug);

    if (!result.success || !result.data) {
        redirect("/");
    }

    const book = result.data;

    return (
        <div className="book-page-container">
            <Link href="/" className="back-btn-floating">
                <ArrowLeft className="size-6 text-[#212a3b]" />
            </Link>

            <div className="max-w-4xl mx-auto flex flex-col gap-8">
                {/* Header card */}
                <section className="vapi-header-card">
                    <div className="vapi-cover-wrapper">
                        <Image
                            src={book.coverURL || "/assets/book.png"}
                            alt={book.title}
                            width={162}
                            height={240}
                            className="vapi-cover-image"
                        />
                        <div className="vapi-mic-wrapper">
                            <button className="vapi-mic-btn shadow-md">
                                <MicOff className="size-7 text-[#212a3b]" />
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-[#212a3b]">
                                {book.title}
                            </h1>
                            <p className="text-lg text-[#212a3b]/70 font-serif">
                                by {book.author}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-2">
                            <div className="vapi-status-indicator">
                                <span className="vapi-status-dot vapi-status-dot-ready" />
                                <span className="vapi-status-text">Ready</span>
                            </div>
                            <div className="vapi-status-indicator">
                                <span className="vapi-status-text">Voice: {getVoice(book.persona).name}</span>
                            </div>
                            <div className="vapi-status-indicator">
                                <span className="vapi-status-text">0:00/15:00</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Transcript area */}
                <section className="transcript-container min-h-[400px]">
                    <div className="transcript-empty">
                        <Mic className="size-12 text-[#212a3b]/20 mb-4" />
                        <h3 className="transcript-empty-text">No conversation yet</h3>
                        <p className="transcript-empty-hint">
                            Click the mic button above to start talking
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default BookDetailsPage;
