import UMD = require('bauhaus-ui-library/umd')
import { Button, type ButtonProps, type SwitchProps } from 'bauhaus-ui-library'
const props: ButtonProps = { type: 'submit' }
const toggle: SwitchProps = { name: 'toggle', required: true }
const umdButton: typeof Button = UMD.Button
export { Button, props, toggle, umdButton }
