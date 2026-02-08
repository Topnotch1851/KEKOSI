import { ParticleButton } from "@/components/ui/particle-button"

function ParticleButtonDemo() {
    return (
        <div className="flex items-center justify-center p-10">
            <ParticleButton successDuration={1000} variant="default">
                Click me!
            </ParticleButton>
        </div>
    )
}

export { ParticleButtonDemo }
