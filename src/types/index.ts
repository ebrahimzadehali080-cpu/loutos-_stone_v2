export type Product={id:number;slug:string;name:string;category:string;subcategory:string;brand:string;price:number;discountPercent:number;inStock:boolean;rating:number;sku:string;tags:string[];specs:Record<string,string>;image:string;unit:string};
export type CartItem={product:Product;quantity:number};
