import {forwardRef} from 'react';

import {useSettings} from '../../../store/SettingsStore';
import {Checkbox} from '../../Checkbox/Checkbox';
import styles from './SettingsMenu.module.css';

interface SettingsMenu {
	top: number;
	left: number;
}

export const SettingsMenu = forwardRef<HTMLDivElement, SettingsMenu>((props, ref) => {
	const {vowels, setVowels} = useSettings();

	return (
		<div ref={ref} className={styles['settings-menu']} style={{...props}}>
			<Checkbox label="Огласовки" id={'vowels'} checked={vowels} handleChange={setVowels} />
		</div>
	);
});
