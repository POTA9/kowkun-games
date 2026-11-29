import { classNames } from '@/helpers/js/classNames'
import styles from './Button.module.sass'
import React from "react"
import { presetClassNames } from '@/helpers/js/presetClassNames'


const Button = ({
	labelColor,
	bgColor,
	disabled,
	pending,
	type,
	labelText,
	presets,
	onClick
}) => {
  const colors = { backgroundColor: bgColor, color: labelColor }
	
	
	const buttonClassNames = () => classNames(
		styles.button,
		pending && styles.pending,
		disabled && styles.disabled,
		presetClassNames(presets, styles)
	)

	return (
		<button
			className={buttonClassNames()}
			style={colors}
			type={type || 'button'}
			disabled={disabled || pending}
			onClick={onClick}
		>
			<div className={styles.animation} />
			
			<div className={styles.content}>
				
				{labelText && <span>{labelText}</span>}
			</div>
		</button>
	)
}

Button.defaultProps = {
	bgColor: 'transparent',
}

export default Button
