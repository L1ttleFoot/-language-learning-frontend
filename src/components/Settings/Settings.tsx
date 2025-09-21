import {Settings as SettingsIcon} from 'lucide-react';
import {useRef} from 'react';
import {createPortal} from 'react-dom';

import {useModal} from '../../hooks/useModal';
import {IconButton} from '../IconButton/IconButton';
import styles from './Settings.module.css';
import {SettingsMenu} from './SettingsMenu/SettingsMenu';

export const Settings = () => {
	const {isOpen, toggleOpen} = useModal();

	const buttonRef = useRef<HTMLButtonElement | null>(null);
	const popoverRef = useRef<HTMLDivElement>(null);

	const getPopoverPosition = () => {
		if (buttonRef.current) {
			const rect = buttonRef.current.getBoundingClientRect();
			return {top: rect.bottom + 5, left: rect.left};
		}
		return {top: 0, left: 0};
	};

	const popoverRoot = document.getElementById('popover-root');

	return (
		<div className={styles.settings}>
			<IconButton onClick={toggleOpen} ref={buttonRef}>
				<SettingsIcon />
			</IconButton>

			{isOpen &&
				popoverRoot &&
				createPortal(<SettingsMenu ref={popoverRef} {...getPopoverPosition()} />, popoverRoot)}
		</div>
	);
};
