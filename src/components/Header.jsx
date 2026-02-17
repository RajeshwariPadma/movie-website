import headerimgae from "../assets/headerimgae.png"
import headerposter from "../assets/headerposter.png";
import { CiSearch } from "react-icons/ci";

export const Header = () => {
    return (
        <div>
            <header className="pt-40 ">
                <img src={headerimgae} className="w-40 h-30 mx-auto " />

                 <img src={headerposter} className="w-110 h-70 mx-auto m-10 border-4" />
               
                <h6 className="text-white  text-wrap w-95 mx-auto text-3xl font-bold py-5">Find <span className="bg-gradient-to-r from-purple-700 to-purple-500 text-transparent bg-clip-text">Movies</span> You'll Enjoy without the Hassle</h6>

                <input type="text" placeholder="search movie here..." className="text-gray-300  bg-gray-500 rounded-xl mx-122 w-130 h-9 p-6 my-5 "/>
                <div className="absolute left-240 top-197 text-gray-900" >
                    <CiSearch />
                    </div>
                
            </header>

        </div>
    )
}