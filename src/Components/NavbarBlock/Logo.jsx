import React from 'react'
import BattleFieldLogo from "../../Assets/Logo-2 (1).png"

const Logo = () => {
  return (
    <aside className="basis-[15%]">
        <figure className="w-full h-full flex justify-center items-center">
            <img src={BattleFieldLogo} alt="BattleFieldMusicLogo" className="w-[120px] h-[60px]"/>
        </figure>
    </aside>
  )
}

export default Logo