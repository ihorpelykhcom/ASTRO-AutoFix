import { serviceDetailsCore } from './serviceDetailsCore';
import { serviceDetailsSystems } from './serviceDetailsSystems';

export interface ServiceDetail {
	eyebrow: string;
	interval: string;
	intervalText: string;
	overview: string;
	included: string[];
	benefits: string[];
	steps: [string, string][];
}

export const priceCategoryMap: Record<string, string> = {
	ТО: 'Технічне обслуговування',
	Діагностика: 'Діагностика',
	Ходова: 'Ходова',
	Двигун: 'Двигун',
	Гальма: 'Гальма',
	Електрика: 'Електрика',
	Кондиціонер: 'Кондиціонер',
	Шини: 'Шини',
};

export const accusativeMap: Record<string, string> = {
	maintenance: 'планове ТО',
	diagnostics: 'комп’ютерну діагностику',
	suspension: 'ремонт підвіски',
	engine: 'обслуговування двигуна',
	brakes: 'обслуговування гальм',
	electrical: 'діагностику автоелектрики',
	'air-conditioning': 'сервіс кондиціонера',
	tires: 'сезонний шиномонтаж',
};

export const nominativeInlineMap: Record<string, string> = {
	maintenance: 'планове ТО',
	diagnostics: 'комп’ютерна діагностика',
	suspension: 'ремонт підвіски',
	engine: 'ремонт і сервіс двигуна',
	brakes: 'обслуговування гальм',
	electrical: 'ремонт автоелектрики',
	'air-conditioning': 'сервіс кондиціонера',
	tires: 'шиномонтаж і балансування',
};

export const serviceDetails: Record<string, ServiceDetail> = {
	...serviceDetailsCore,
	...serviceDetailsSystems,
};
