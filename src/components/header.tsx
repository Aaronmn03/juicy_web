import ShoppingBag from '../assets/images/shopping-bag.svg';
import Acount from '../assets/images/acount.svg';

export default function Header() {
  return (
    <div className="w-full justify-evenly row flex h-12 items-center">
        <div>
            <h2 className="font-Noto">Juicy</h2>
        </div>
        <div className="row flex gap-3">
            <h3>Flavour</h3>
            <h3>Drinks</h3>
            <h3>Fruit</h3>
            <h3>About</h3>
            <h3>Contact</h3>
        </div>
        <div className="row flex">
            <img src={Acount} alt="Account" className="w-6 h-6"/>
            <img src={ShoppingBag} alt="Shopping Bag" className="w-6 h-6"/>
        </div>
    </div>
    )
}