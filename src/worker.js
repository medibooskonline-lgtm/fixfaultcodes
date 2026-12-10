import {onRequest} from '../functions/_middleware.js';
export default {fetch(request,env){return onRequest({request,env,next:()=>env.ASSETS.fetch(request)});}};
