import { Button } from 'antd'
import { NavbarContainer } from './style'
import { PictureOutlined } from '@ant-design/icons'

function Navbar() {
  return (
    <NavbarContainer>
        <Button className='home_btn' href="/"><PictureOutlined /></Button>
        <div className="sections">
 
        </div>
    </NavbarContainer>
  )
}

export default Navbar
