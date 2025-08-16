
import { useState } from 'react'
import CenterText from './Start/CenterText'
import Logo from './Start/Logo'
import Rect1 from './/Start/Rect1'
import Rect2 from './/Start/Rect2'
import Rect3 from './/Start/Rect3'
import Rect4 from './/Start/Rect4'
import Rect5 from './/Start/Rect5'
import Rect6 from './/Start/Rect6'
function StartIntro() {
    return (
        <>
            {/* <CenterText></CenterText>  */}
            <div className='position-absolute'>
                <Logo></Logo>
                <Rect1></Rect1>
                <Rect2></Rect2>
                <Rect3></Rect3>
                <Rect4></Rect4>
                <Rect5></Rect5>
                <Rect6></Rect6>
            </div>
        </>
    )
}
export default StartIntro