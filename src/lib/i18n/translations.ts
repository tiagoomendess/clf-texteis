import type { Locale } from './locales';

export type Translations = {
	meta: {
		title: string;
		description: string;
	};
	hero: {
		tagline: string;
	};
	contact: {
		title: string;
		address: string;
		generalContact: string;
		managerContact: string;
		email: string;
		phone: string;
		viewOnMap: string;
	};
	footer: {
		copyright: string;
	};
	languageLabel: string;
};

export const translations: Record<Locale, Translations> = {
	pt: {
		meta: {
			title: 'CLF Têxteis — Fabricante de Vestuário em Barcelos, Portugal',
			description:
				'A CLF Têxteis é uma empresa portuguesa de confeção têxtil especializada em vestuário para homem, mulher e criança, localizada em Carapeços, Barcelos.'
		},
		hero: {
			tagline: 'Qualidade têxtil, feita em Portugal'
		},
		contact: {
			title: 'Contactos',
			address: 'Morada',
			generalContact: 'Contacto Geral',
			managerContact: 'Diretor Geral',
			email: 'Email',
			phone: 'Telefone',
			viewOnMap: 'Ver no Mapa'
		},
		footer: {
			copyright: 'Todos os direitos reservados.'
		},
		languageLabel: 'Idioma'
	},
	en: {
		meta: {
			title: 'CLF Têxteis — Clothing Manufacturer in Barcelos, Portugal',
			description:
				'CLF Têxteis is a Portuguese textile manufacturing company specialising in clothing for men, women and children, located in Carapeços, Barcelos.'
		},
		hero: {
			tagline: 'Quality textiles, made in Portugal'
		},
		contact: {
			title: 'Contact Us',
			address: 'Address',
			generalContact: 'General Contact',
			managerContact: 'General Manager',
			email: 'Email',
			phone: 'Phone',
			viewOnMap: 'View on Map'
		},
		footer: {
			copyright: 'All rights reserved.'
		},
		languageLabel: 'Language'
	},
	fr: {
		meta: {
			title: 'CLF Têxteis — Fabricant de Vêtements à Barcelos, Portugal',
			description:
				'CLF Têxteis est une entreprise portugaise de fabrication textile spécialisée dans les vêtements pour hommes, femmes et enfants, à Carapeços, Barcelos.'
		},
		hero: {
			tagline: 'Textile de qualité, fabriqué au Portugal'
		},
		contact: {
			title: 'Nous Contacter',
			address: 'Adresse',
			generalContact: 'Contact Général',
			managerContact: 'Directeur Général',
			email: 'E-mail',
			phone: 'Téléphone',
			viewOnMap: 'Voir sur la Carte'
		},
		footer: {
			copyright: 'Tous droits réservés.'
		},
		languageLabel: 'Langue'
	},
	it: {
		meta: {
			title: 'CLF Têxteis — Produttore di Abbigliamento a Barcelos, Portogallo',
			description:
				"CLF Têxteis è un'azienda tessile portoghese specializzata nella produzione di abbigliamento per uomo, donna e bambino, situata a Carapeços, Barcelos."
		},
		hero: {
			tagline: 'Tessuti di qualità, prodotti in Portogallo'
		},
		contact: {
			title: 'Contattaci',
			address: 'Indirizzo',
			generalContact: 'Contatto Generale',
			managerContact: 'Direttore Generale',
			email: 'E-mail',
			phone: 'Telefono',
			viewOnMap: 'Vedi sulla Mappa'
		},
		footer: {
			copyright: 'Tutti i diritti riservati.'
		},
		languageLabel: 'Lingua'
	},
	de: {
		meta: {
			title: 'CLF Têxteis — Bekleidungshersteller in Barcelos, Portugal',
			description:
				'CLF Têxteis ist ein portugiesisches Textilunternehmen, das auf die Herstellung von Bekleidung für Damen, Herren und Kinder spezialisiert ist, in Carapeços, Barcelos.'
		},
		hero: {
			tagline: 'Qualitätstextilien aus Portugal'
		},
		contact: {
			title: 'Kontakt',
			address: 'Adresse',
			generalContact: 'Allgemeiner Kontakt',
			managerContact: 'Geschäftsführer',
			email: 'E-Mail',
			phone: 'Telefon',
			viewOnMap: 'Auf der Karte ansehen'
		},
		footer: {
			copyright: 'Alle Rechte vorbehalten.'
		},
		languageLabel: 'Sprache'
	},
	es: {
		meta: {
			title: 'CLF Têxteis — Fabricante de Ropa en Barcelos, Portugal',
			description:
				'CLF Têxteis es una empresa portuguesa de fabricación textil especializada en ropa para hombre, mujer y niños, ubicada en Carapeços, Barcelos.'
		},
		hero: {
			tagline: 'Textiles de calidad, fabricados en Portugal'
		},
		contact: {
			title: 'Contacto',
			address: 'Dirección',
			generalContact: 'Contacto General',
			managerContact: 'Director General',
			email: 'Correo',
			phone: 'Teléfono',
			viewOnMap: 'Ver en el Mapa'
		},
		footer: {
			copyright: 'Todos los derechos reservados.'
		},
		languageLabel: 'Idioma'
	},
	nl: {
		meta: {
			title: 'CLF Têxteis — Kledingfabrikant in Barcelos, Portugal',
			description:
				'CLF Têxteis is een Portugees textielbedrijf gespecialiseerd in kleding voor heren, dames en kinderen, gevestigd in Carapeços, Barcelos.'
		},
		hero: {
			tagline: 'Kwaliteitstextiel, gemaakt in Portugal'
		},
		contact: {
			title: 'Contact',
			address: 'Adres',
			generalContact: 'Algemeen Contact',
			managerContact: 'Algemeen Directeur',
			email: 'E-mail',
			phone: 'Telefoon',
			viewOnMap: 'Bekijk op Kaart'
		},
		footer: {
			copyright: 'Alle rechten voorbehouden.'
		},
		languageLabel: 'Taal'
	}
};
