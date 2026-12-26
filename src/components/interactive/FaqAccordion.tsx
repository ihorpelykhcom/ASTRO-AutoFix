import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';

interface Props {
	items: [string, string][];
	className?: string;
}

export function FaqAccordion({ items, className }: Props) {
	return (
		<Accordion type="single" collapsible defaultValue="item-0" className={className ?? 'flex flex-col gap-3'}>
			{items.map(([question, answer], idx) => (
				<AccordionItem key={question} value={`item-${idx}`}>
					<AccordionTrigger>{question}</AccordionTrigger>
					<AccordionContent>{answer}</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
}
