(function() {
  const BASE_URL =
    'https://cdn.shopify.com/extensions/e7fe2d92-ebe5-464b-b95b-56df0343510d/0.0.0/assets';

  const scriptElement = document.createElement('script');
  scriptElement.type = 'text/javascript';
  scriptElement.async = !0;
  scriptElement.src = `${BASE_URL}/avada-joy-blocks.min.js?v=${new Date().getTime()}`;
  const firstScript = document.getElementsByTagName('script')[0];
  firstScript.parentNode.insertBefore(scriptElement, firstScript);
})();
