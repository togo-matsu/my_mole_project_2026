import ProductContent from "./ProductContent";

// ビルド時に必要なIDリスト
export function generateStaticParams() {
  return [
    { id: "1" }, { id: "2" }, { id: "3" }, 
    { id: "4" }, { id: "5" }, { id: "6" }
  ];
}

// 外枠（サーバーコンポーネント）
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductContent id={id} />;
}