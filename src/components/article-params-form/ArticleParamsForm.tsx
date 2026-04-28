import { useState, useEffect, useRef, FormEvent } from 'react';
import type { ArticleStateType, OptionType } from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { clsx } from 'clsx';

import {
	fontFamilyOptions,
	fontSizeOptions,
	defaultArticleState,
	contentWidthArr,
	backgroundColors,
	fontColors,
} from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';
import { RadioGroup } from 'src/ui/radio-group';
import type { MouseEvent as ReactMouseEvent } from 'react';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	onApply: (styles: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ onApply }: ArticleParamsFormProps) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [font, setFont] = useState<OptionType>(
		defaultArticleState.fontFamilyOption
	);
	const [fontSize, setFontSize] = useState<OptionType>(
		defaultArticleState.fontSizeOption
	);
	const [fontColor, setFontColor] = useState<OptionType>(
		defaultArticleState.fontColor
	);
	const [backgroundColor, setBackgroundColor] = useState<OptionType>(
		defaultArticleState.backgroundColor
	);
	const [contentWidth, setContentWidth] = useState<OptionType>(
		defaultArticleState.contentWidth
	);
	const refContainer = useRef<HTMLElement>(null);

	const handleClick = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	const resetForm = (e?: ReactMouseEvent<HTMLButtonElement>) => {
		e?.preventDefault();
		setFont(defaultArticleState.fontFamilyOption);
		setFontSize(defaultArticleState.fontSizeOption);
		setFontColor(defaultArticleState.fontColor);
		setBackgroundColor(defaultArticleState.backgroundColor);
		setContentWidth(defaultArticleState.contentWidth);
		onApply(defaultArticleState);
		setIsMenuOpen(false);
	};

	const handleApply = (event?: FormEvent<HTMLFormElement>) => {
		event?.preventDefault();
		onApply({
			fontFamilyOption: font,
			fontSizeOption: fontSize,
			fontColor: fontColor,
			backgroundColor: backgroundColor,
			contentWidth: contentWidth,
		});
		setIsMenuOpen(false);
	};

	useEffect(() => {
		if (!isMenuOpen) return;

		const handleClickOutside = (e: globalThis.MouseEvent) => {
			const target = e.target as Element | null;
			if (!target) return;
			if (target.closest('[data-ignore-outside]')) return;

			if (
				refContainer.current &&
				!refContainer.current.contains(target as Node)
			) {
				setIsMenuOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isMenuOpen]);

	useEffect(() => {
		if (!isMenuOpen) return;

		const handleEnter = (e: KeyboardEvent) => {
			if (e.key === 'Enter') {
				e.preventDefault();
				setTimeout(() => {
					handleApply();
				}, 0);
			}
		};

		document.addEventListener('keydown', handleEnter);

		return () => {
			document.removeEventListener('keydown', handleEnter);
		};
	}, [isMenuOpen]);

	return (
		<>
			<ArrowButton isOpen={isMenuOpen} onClick={handleClick} />
			<aside
				className={clsx(styles.container, {
					[styles.container_open]: isMenuOpen,
				})}
				ref={refContainer}>
				<form onSubmit={handleApply} className={styles.form}>
					<h1 className={styles.h1}>Задайте параметры</h1>
					<Select
						title={'шрифт'}
						selected={font}
						options={fontFamilyOptions}
						onChange={(selected) => {
							setFont(selected);
						}}></Select>
					<RadioGroup
						name={'fontSize'}
						options={fontSizeOptions}
						selected={fontSize}
						title={'Размер Шрифта'}
						onChange={(selected) => {
							setFontSize(selected);
						}}></RadioGroup>
					<Select
						title={'цвет шрифта'}
						selected={fontColor}
						options={fontColors}
						onChange={(selected) => {
							setFontColor(selected);
						}}></Select>
					<Separator></Separator>
					<Select
						title={'цвет фона'}
						selected={backgroundColor}
						options={backgroundColors}
						onChange={(selected) => {
							setBackgroundColor(selected);
						}}></Select>
					<Select
						title={'ширина контента'}
						selected={contentWidth}
						options={contentWidthArr}
						onChange={(selected) => {
							setContentWidth(selected);
						}}></Select>
					<div className={styles.bottomContainer}>
						<Button
							onClick={resetForm}
							title='Сбросить'
							htmlType='reset'
							type='clear'
						/>
						<Button
							/*onClick={handleApply}*/
							title='Применить'
							htmlType='submit'
							type='apply'
						/>
					</div>
				</form>
			</aside>
		</>
	);
};
