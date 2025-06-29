class ApexProductDialog{constructor({handle,salePrice,tag,viewMore,viewLess,buttonAdd}){this.handle=handle,this.salePrice=salePrice,this.tag=tag,this.t_viewMore=viewMore,this.t_viewLess=viewLess,this.t_buttonAdd=buttonAdd,this.currentVariant=null,this.currentOptions=[],this.product=null,this.context=null,this.showProductDialog(),this.bindMaskEvent(),this.queryProduct().then(()=>{this.context&&(this.getFirstAvailableVariant(),this.createDialogHTML(),this.bindOptionEvent(),this.bindViewDescEvent(),this.initApexSwiper())})}showProductDialog=()=>{const dialog=document.createElement("div");dialog.classList.add("apex-product-dialog");const __HTML=`
      <div class="apex-product-dialog__mask"></div>
      <div class="apex-product-dialog__container">
        <div class="apex-product-dialog__content">
          <div class="apex-product-dialog__body">
            <div class="loading">
              <div class="loading__spinner"></div>
            </div>
          </div>
        </div>
      </div>
    `;dialog.innerHTML=__HTML,document.body.appendChild(dialog),this.context=dialog};queryProduct=()=>new Promise((resolve,reject)=>{fetch(`${Shopify.routes.root}products/${this.handle}.js`).then(response=>{if(!response.ok)throw new Error(`\u67E5\u8BE2\u5546\u54C1\u5931\u8D25\uFF0C\u72B6\u6001\u7801: ${response.status}`);return response.json()}).then(data=>(this.product=data,resolve(data),data)).catch(error=>{reject()})});getFirstAvailableVariant=()=>{const variants=this.product.variants;if(variants.length===0)return null;this.currentVariant=variants.find(item=>item.available),this.currentOptions=[...this.currentVariant.options]};handleVariantName=name=>name.toLowerCase().replace(/\s+/g,"_");createScrollSnapHTML=()=>`
    <div class="apex-swiper">
      <div class="apex-swiper-wrapper">
        <div class="apex-swiper-scroll">
          ${this.product.media.map(media=>`<div class="swiper-slide"><img src="${media.preview_image.src}" data-control="${media.position}"></div>`).join("")}
        </div>
      </div>
    </div>
    `;getPrice=()=>{const{price,compareAtPrice}=this.currentVariant,thisPrice=this.salePrice??price,delPrice=this.salePrice?price:compareAtPrice;return delPrice==thisPrice?"":[Apex.currencyFormatter().formatPrice(thisPrice),Apex.currencyFormatter().formatPrice(delPrice)]};createPriceHTML=()=>{const[price,compareAtPrice]=this.getPrice();return`
    <div class="apex-product-dialog__price">
      <span class="apex-product-dialog__price-sale">${price}</span>
      ${compareAtPrice?`<del class="apex-product-dialog__price-old">${compareAtPrice}</del>`:""}
      ${this.tag?`<span class="associalted-sale-tag mirror-effect">${this.tag}</span>`:""}
    </div>
    `};createOptionsHTML=()=>{const{options,variants}=this.product;if(!options||options.length===0||variants.length===1)return"";const currentOptions=this.currentVariant.options;return`
      <div class="apex-product-dialog__option">
        <div class="apex-product-dialog__option-list">
          ${options.map(option=>`
              <fieldset class="apex-product-dialog__option-section">
              <h3>${option.name}</h3>
              <div class="apex-product-dialog__option-section-row">
                ${option.values.map(value=>`
                  <label 
                    data-name="${this.handleVariantName(option.name)}" 
                    class="apex-product-dialog__option-item ${currentOptions.includes(value)?"active":""}"
                  >
                    <input 
                      type="radio" 
                      data-position="${option.position}" 
                      name="${this.handleVariantName(option.name)}" 
                      value="${value}" ${currentOptions.includes(value)?"checked":""}
                    >
                    <span>${value}</span>
                  </label>
                  `).join("")}
              </div>
              </fieldset>
              `).join("")}
        </div>
      </div>
    `};createAddToCartButton=()=>`
    <form
      method="post"
      action="/cart/add"
      id="associal_${this.product.id}"
      accept-charset="UTF-8"
      enctype="multipart/form-data"
      is="product-form"
      class="apex-product-dialog__add-form"
    >
      <input type="hidden" name="form_type" value="product">
      <input type="hidden" name="utf8" value="\u2713">
      <input type="hidden" name="product-id" value="${this.product.id}">
      <input type="hidden" name="id" value="${this.product.variants[0].id}">
      <div class="v-stack gap-4">
        <buy-buttons form="associal_${this.product.id}">
          <button type="submit" class="apex-product-dialog__submit" is="custom-button">
            <div>${this.t_buttonAdd}</div>
          </button>
        </buy-buttons>
      </div>
    </form>
    `;getVariantLink=()=>{const product=this.product,variant=this.currentVariant;return`${Shopify.routes.root}products/${product.handle}?variant=${variant.id}`};createDialogHTML=()=>{const product=this.product,dialogBody=this.context.querySelector(".apex-product-dialog__body"),__HTML=`
      ${this.createScrollSnapHTML()}
      <a class="apex-product-dialog__title" href="${this.getVariantLink()}">${product.title}</a>
      ${this.createPriceHTML()}
      ${this.createOptionsHTML()}
      ${this.createAddToCartButton()}
      <div class="apex-product-dialog__desc">${product.description}</div>
      <button class="apex-product-dialog__view-desc">
        <span class="more">${this.t_viewMore}</span>
        <span class="less">${this.t_viewLess}</span>
        <span class="animated-arrow"></span>
      </button>
    `;dialogBody.innerHTML=__HTML};bindOptionEvent=()=>{const options=this.product.options;!options||options.length===0||options.forEach(option=>{const{variants}=this.product;this.context.querySelectorAll(`[name="${this.handleVariantName(option.name)}"]`).forEach(element=>{element.addEventListener("change",event=>{const el=event.target,value=el.value,position=el.dataset.position,newOptions=[...this.currentVariant.options];newOptions[Number(position)-1]=value;const selectedVariant=variants.find(variant=>variant.options.every((option2,index)=>option2===newOptions[index]));if(selectedVariant){if(this.swiper){const imgPosition=selectedVariant.featured_media.position;imgPosition&&this.swiper.scrollToIndex(Number(imgPosition)-1)}this.currentVariant=selectedVariant,this.currentOptions=selectedVariant.options,this.updatePrice(),this.context.querySelector(`[data-name="${el.name}"].active`).classList.remove("active"),el.parentNode.classList.add("active")}})})})};updatePrice=()=>{const[price,compareAtPrice]=this.getPrice(),priceElement=this.context.querySelector(".apex-product-dialog__price-sale"),delPriceElement=this.context.querySelector(".apex-product-dialog__price-old"),variantIdElement=this.context.querySelector(".apex-product-dialog__add-form input[name='id']"),titleElement=this.context.querySelector(".apex-product-dialog__title");titleElement.href=this.getVariantLink(),priceElement.textContent=price,variantIdElement.value=this.currentVariant.id,delPriceElement&&compareAtPrice&&(delPriceElement.textContent=compareAtPrice)};bindViewDescEvent=()=>{const viewDescElement=this.context.querySelector(".apex-product-dialog__view-desc");viewDescElement.addEventListener("click",()=>{const descElement=this.context.querySelector(".apex-product-dialog__desc");viewDescElement.classList.toggle("active"),viewDescElement.classList.contains("active")?(descElement.style.height=`${descElement.scrollHeight}px`,setTimeout(()=>{descElement.scrollIntoView({behavior:"smooth",block:"start"})},300)):descElement.style.height="0"})};bindMaskEvent=()=>{this.context.querySelector(".apex-product-dialog__mask").addEventListener("click",()=>{document.body.removeChild(this.context),this.context=null})};initApexSwiper=()=>{const swiperElement=this.context.querySelector(".apex-swiper");swiperElement&&(this.swiper=new ApexSwiper(swiperElement))}}window.ApexProductDialog=ApexProductDialog;
//# sourceMappingURL=/cdn/shop/t/32/assets/apex-product-dialog.js.map?v=166046598611548718601749259643
