"use client";
import { TextGenerateEffect } from "./ui/text-generate-effect";

const words = `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptate itaque tenetur ratione vero! Ducimus minima soluta fugit repudiandae tempora quod adipisci eos a provident animi ab iste itaque suscipit nobis maiores, obcaecati harum rem? Numquam tenetur quisquam sunt amet cupiditate corrupti, consequatur blanditiis, in nemo temporibus ipsa earum iste dignissimos ipsam impedit. Dolore magnam, minima voluptatem sunt atque voluptas aut deleniti dolorum delectus suscipit ipsum cum natus quod debitis ipsa. Cum consequuntur asperiores impedit neque natus repellat, architecto id minus provident voluptatem soluta dignissimos facilis unde similique placeat voluptate ipsum velit sapiente corrupti facere! Soluta velit quia deserunt corporis quo.
`;

export function TextGenerateEffectDemo() {
  return <TextGenerateEffect words={words} />;
}
