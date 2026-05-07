import { createFileRoute } from "@tanstack/react-router";
import { greet } from "../../hello-wasm/pkg/hello_wasm.js";
import { Button } from "#/components/ui/button.tsx";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="p-8">
      <Button
        onClick={() => {
          greet("World!");
        }}
      >
        Click me!
      </Button>
    </div>
  );
}
