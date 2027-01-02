// Pictures that fail on a shaky connection get three more tries. Import this before anything loads.
import {ImageLoader} from 'three'
const load=ImageLoader.prototype.load
ImageLoader.prototype.load=function(url,done,progress,fail,n=0){
 return load.call(this,url,done,progress,e=>{if(n<3)setTimeout(()=>this.load(url,done,progress,fail,n+1),500*3**n);else fail?.(e)})
}
