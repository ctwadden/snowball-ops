// Painted art. The build supplies data URLs for the single file and short paths for the hosted page.
export const art=typeof __ART__==='undefined'?{}:__ART__
export const picture=name=>art[name]?'background-image:url('+art[name]+')':''
