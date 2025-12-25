import { Button } from 'antd'
import { NavbarContainer } from './style'
import { PictureOutlined } from '@ant-design/icons'

function Navbar() {
  return (
    <NavbarContainer>
        <Button className='home_btn' href="/"><PictureOutlined /></Button>
        <div className="sections">
          <Button type='primary' href="/liked">Liked Photos</Button>
          <Button type='primary' href="/disliked">Disliked Photos</Button>
        </div>
    </NavbarContainer>
  )
}

export default Navbar
