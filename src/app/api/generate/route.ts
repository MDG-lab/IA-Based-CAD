import { InferenceClient } from "@huggingface/inference";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    const client = new InferenceClient(process.env.HF_TOKEN);

    const blob = await client.textToImage(
      {
        model: "openai/shap-e",
        inputs: prompt,
      },
      { outputType: "blob" }
    );

    const buffer = Buffer.from(await blob.arrayBuffer());

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "model/gltf-binary",
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to generate model" },
      { status: 500 }
    );
  }
}
