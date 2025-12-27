import { Metadata } from "next"


type Props = {
  params:Promise<{productId:string}>
}

export const generateMetadata = async ({params}:Props) :Promise<Metadata> => {
  const {productId} = await params

  const title = await new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(`Iphone  ${productId}`)
    }, 100)});

  return {
    title: title,
    description: `This is the details page for product ${productId}`,
  }
}

const ProductDetails = async ({params}:Props) => {

    const productId = await (await params).productId
  return (
    <div>
      individual Products {productId}
    </div>
  )
}

export default ProductDetails
