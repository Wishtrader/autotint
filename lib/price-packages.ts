export interface PricePackage {
  id: string
  title: string
  description: string
  prefix: string
  price: string
  currency: string
}

export const DEFAULT_PRICE_PACKAGES: PricePackage[] = [
  {
    id: 'mini',
    title: 'MINI',
    description: 'Капот частично, полоса над лобовым стеклом, антиманикюр, торцы дверей',
    prefix: 'от',
    price: '660',
    currency: 'BYN',
  },
  {
    id: 'lite',
    title: 'LITE',
    description:
      'Капот частично, крылья частично, полоса над лобовым стеклом, фары+ПТФ, антиманикюр, торцы дверей',
    prefix: 'от',
    price: '880',
    currency: 'BYN',
  },
  {
    id: 'lite-plus',
    title: 'LITE+',
    description:
      'Капот частично, крылья частично, полоса над лобовым стеклом, стойки лобового стекла, фары+ПТФ, антиманикюр, торцы дверей, полка заднего бампера, внутренние пороги дверей',
    prefix: 'от',
    price: '1375',
    currency: 'BYN',
  },
  {
    id: 'standart',
    title: 'STANDART',
    description:
      'Капот целиком, крылья частично, полоса над лобовым стеклом, стойки лобового стекла, фары+ПТФ, антиманикюр, торцы дверей, пороги 4 шт, полка заднего бампера',
    prefix: 'от',
    price: '1595',
    currency: 'BYN',
  },
  {
    id: 'standart-plus',
    title: 'STANDART+',
    description:
      'Капот целиком, крылья целиком, фары+ПТФ, полоса над лобовым стеклом, стойки лобового стекла, торцы дверей, антиманикюр, полка заднего бампера, внутренние пороги дверей',
    prefix: 'от',
    price: '2185',
    currency: 'BYN',
  },
  {
    id: 'premium',
    title: 'PREMIUM',
    description:
      'Капот целиком, крылья целиком, передний бампер, фары+ПТФ, зеркала, полоса над лобовым стеклом, стойки лобового стекла, торцы дверей, антиманикюр, полка заднего бампера, внутренние пороги дверей',
    prefix: 'от',
    price: '2940',
    currency: 'BYN',
  },
  {
    id: 'full',
    title: 'ПОЛНАЯ',
    description: 'Оклейка всего кузова целиком',
    prefix: 'от',
    price: '7 890',
    currency: 'BYN',
  },
  {
    id: 'full-no-roof',
    title: 'ПОЛНАЯ без крыши',
    description: 'Оклейка всего кузова, кроме крыши',
    prefix: 'от',
    price: '6 503',
    currency: 'BYN',
  },
]
