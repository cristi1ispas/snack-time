import { useAppStore } from '../store/useAppStore';

function ProductGridItem({ product }) {

  const joints = useAppStore((state) => state.joints);
  const productJoints = Object.values(joints)
    .filter(joint => joint.prod_id === product.id);
  const discounts = useAppStore((state) => state.discounts);
  const productDiscounts = Object.values(discounts)
    .filter(discount => discount.prod_id === product.id);
  const setProductPageProd = useAppStore((state) => state.setProductPageProd);

  function handleLowestPrice() {
    if (productJoints.length > 0) {
      const lowestPrice = Math.min(...productJoints.map(j => j.price));
      return (
      <>
        <span>{Math.trunc(lowestPrice)}</span>
        <sup>.{lowestPrice.toFixed(2).split('.')[1]}</sup>
      </>);
    }
    return (
    <>
      <span style={{ fontSize: '20px' }}>No price...</span>
      <sup>yet</sup>
    </>);
  }

  return (
    <div className="productGridItem" >
      <div className="productGridArea" onClick={() => setProductPageProd([ product.id, productJoints, productDiscounts ])}>
        <img src={product.image
        ? product.image
        : 'https://static.mega-image.ro/medias/sys_master/products/h8c/hb6/9434312409118.jpg'}
        alt={`${product.brand} ${product.name} ${product.flavour}`}/>
        <div className="gridProductDetails">
          {product.brand !== product.name && (
          <span className="productBrandTag">{product.brand}</span>
          )}
          <span className="productNameTag">
            {product.name}
          </span>
          <div className='FlavourQuant'>
            <span className="productFlavourTag">{product.flavour}</span>
            <span className='productQuantTag'>
              {product.quant} {[1, 7].includes(product.category) ? 'L' : 'g'}
            </span>
          </div>
        </div>
      </div>
      { product.lim_edition && 
      (<div className='productLimEdAlert'>
        <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="#000000"><path d="m347-72-75-124-141-32 13-144-96-108 96-108-13-144 141-32 75-124 133 57 133-57 75 124 141 32-13 144 96 108-96 108 13 144-141 32-75 124-133-57-133 57Zm29-91 104-44 104 44 58-97 110-25-10-111 74-84-74-84 10-111-110-25-58-97-104 44-104-44-58 97-110 24 10 112-74 84 75 84-11 112 110 25 58 96Zm104-317Zm25.5 181.5Q516-309 516-324t-10.5-25.5Q495-360 480-360t-25.5 10.5Q444-339 444-324t10.5 25.5Q465-288 480-288t25.5-10.5ZM444-432h72v-240h-72v240Z"/></svg>
        <span>Limited!</span>
      </div>)}
      <md-icon-button className="productFavBtn" toggle disabled>
        <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="#000000"><path d="m480-144-50-45q-100-89-165-152.5t-102.5-113Q125-504 110.5-545T96-629q0-89 61-150t150-61q49 0 95 21t78 59q32-38 78-59t95-21q89 0 150 61t61 150q0 43-14 83t-51.5 89q-37.5 49-103 113.5T528-187l-48 43Zm0-97q93-83 153-141.5t95.5-102Q764-528 778-562t14-67q0-59-40-99t-99-40q-35 0-65.5 14.5T535-713l-35 41h-40l-35-41q-22-26-53.5-40.5T307-768q-59 0-99 40t-40 99q0 33 13 65.5t47.5 75.5q34.5 43 95 102T480-241Zm0-264Z"/></svg>
        <svg slot='selected' xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#EA3323"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z"/></svg>
      </md-icon-button>
      <md-divider onClick={() => setProductPageProd([ product.id, productJoints, productDiscounts ])} />
      <div className="productDetailsPrice" onClick={() => setProductPageProd([ product.id, productJoints, productDiscounts ])} >
        {handleLowestPrice()}
        {productDiscounts.length > 0 &&
        <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#ff0000"><path d="M480-96q-24 0-46-9t-39-26q-24-24-45.5-33t-56.5-9q-50 0-85-35t-35-85q0-34-9-56t-33-46q-17-17-26-39t-9-46q0-24 9-46t26-39q24-24 33-45.5t9-56.5q0-50 35-85t85-35q34 0 56-9t46-33q17-17 39-26t46-9q24 0 46 9t39 26q24 24 45.5 33t56.5 9q50 0 85 35t35 85q0 34 9 56t33 46q17 17 26 39t9 46q0 24-9 46t-26 39q-24 24-33 45.5t-9 56.5q0 50-35 85t-85 35q-34 0-56 9t-46 33q-17 17-39 26t-46 9Zm0-72q10 0 18.5-3.5T514-182q34-35 69-49t84-14q20.4 0 34.2-13.8Q715-272.6 715-293q0-49 14-83.5t49-69.5q14-14 14-34t-14-34q-35-35-49-69.5T715-667q0-20.4-13.8-34.2Q687.4-715 667-715q-49 0-83.5-14T514-778q-7-7-15.5-10.5T480-792q-10 0-18.5 3.5T446-778q-34 35-69 49t-84 14q-20.4 0-34.2 13.8Q245-687.4 245-667q0 49-14 83.5T182-514q-14 14-14 34t14 34q35 35 49 69.5t14 83.5q0 20.4 13.8 34.2Q272.6-245 293-245q49 0 83.5 14t69.5 49q7 7 15.5 10.5T480-168Zm108-144q25 0 42.5-17.5T648-372q0-25-17.5-42.5T588-432q-25 0-42.5 17.5T528-372q0 25 17.5 42.5T588-312Zm-204-21 240-240-51-51-240 240 51 51Zm30.5-212.5Q432-563 432-588t-17.5-42.5Q397-648 372-648t-42.5 17.5Q312-613 312-588t17.5 42.5Q347-528 372-528t42.5-17.5ZM480-480Z"/></svg>}
      </div>
      <md-outlined-icon-button className="addToBasketBtn" toggle >
        <md-icon>add_shopping_cart</md-icon>
        <md-icon slot="selected">check</md-icon>
      </md-outlined-icon-button>
    </div>
  )
}

export default ProductGridItem