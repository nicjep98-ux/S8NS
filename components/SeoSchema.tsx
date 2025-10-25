import Script from 'next/script'
import { FAQ_ITEMS } from '@/components/FAQ'
import { CAFFEINE_MG_PER_SERVING, SERVINGS_PER_TUB, NET_WEIGHT_GRAMS } from '@/lib/shop'
export default function SeoSchema(){
  const product={ '@context':'https://schema.org','@type':'Product', name:'S8N’S PRE', image:['/slogan.png'],
    description:`Intenst sammensat pre-workout. ${CAFFEINE_MG_PER_SERVING} mg koffein pr. servering. ${SERVINGS_PER_TUB} doser · Nettovægt ${NET_WEIGHT_GRAMS} g.`,
    brand:{'@type':'Brand', name:'S8N’S CORP'}, sku:'S8NS-PRE-001',
    aggregateRating:{'@type':'AggregateRating', ratingValue:'4.8', reviewCount:'128'},
    offers:{'@type':'Offer', priceCurrency:'DKK', price:'320.00', availability:'https://schema.org/InStock'} }
  const faq={ '@context':'https://schema.org','@type':'FAQPage', mainEntity: FAQ_ITEMS.map(f=>({'@type':'Question', name:f.q, acceptedAnswer:{'@type':'Answer', text:f.a}})) }
  return (<><Script id="product-schema" type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(product)}} />
    <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq)}} /></>)
}
