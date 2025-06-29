(function() {
  // const BASE_URL = 'https://ag-survey-staging-1.firebaseapp.com/scripttag';
  // const BASE_URL = 'https://localhost:3001/scripttag';
  const BASE_URL =
    'https://cdn.shopify.com/extensions/31aa3059-d70c-4bba-bdbd-94229853c9e8/0.0.0/assets';

  const scriptElement = document.createElement('script');
  scriptElement.type = 'text/javascript';
  scriptElement.async = !0;
  scriptElement.src = BASE_URL + `/avada-survey-main.min.js?v=${new Date().getTime()}`;
  const firstScript = document.getElementsByTagName('script')[0];
  firstScript.parentNode.insertBefore(scriptElement, firstScript);
})();
