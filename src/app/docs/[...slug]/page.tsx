
const Docs =  ({params}: {params:{slug: string[]}}) => {
    const {slug} =  params
    console.log('slug:', slug);
 
 if (!slug) {
    return <div>No slug provided</div>
  }
  if (slug.length === 1) {
    return <div>First Level: {slug[0]}</div>
  } 
  if (slug.length === 2) {
    return <div>Second Level: {slug[0]} and {slug[1]}</div>
  }
  if (slug.length === 3) {
    return <div>Third Level: {slug[0]}, {slug[1]} and {slug[2]}</div>
  }
 
    return (
    <div>
      THIS IS NESTEAD DOCS PAGE
    </div>
  )
}

export default Docs
