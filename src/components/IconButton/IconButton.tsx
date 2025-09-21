import {type ReactNode, forwardRef} from 'react';

import styles from './IconButton.module.css';

interface IconButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	children: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButton>(({children, ...props}, ref) => {
	return (
		<button ref={ref} className={styles['icon-button']} {...props}>
			{children}
		</button>
	);
});
