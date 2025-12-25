import { Spin } from 'antd'
import { LoaderStyled } from './style'

function Loader() {
  return (
    <LoaderStyled>
      <div>
         <Spin size="large" />
      </div>
    </LoaderStyled>
  )
}

export default Loader
