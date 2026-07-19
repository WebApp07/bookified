const VapiControls = () => {
    return (
        <section className="transcript-container min-h-[400px]">
        <div className="transcript-empty">
        <Mic className="size-12 text-[#212a3b]/20 mb-4" />
        <h3 className="transcript-empty-text">No conversation yet</h3>
    <p className="transcript-empty-hint">
        Click the mic button above to start talking
    </p>
    </div>
    </section>
    )
}