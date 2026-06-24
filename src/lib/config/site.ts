export const SITE = {
	name: 'CLF Têxteis',
	url: 'https://clftexteis.com',
	address: {
		street: 'Rua do Barroco 272',
		postal: '4750-397',
		city: 'Carapeços',
		region: 'Barcelos',
		country: 'Portugal',
		countryCode: 'PT'
	},
	geo: {
		lat: 41.576243,
		lng: -8.628573
	},
	contacts: {
		general: {
			email: 'geral@clftexteis.com',
			phone: '+351253822328',
			phoneDisplay: '+351 253 822 328'
		},
		manager: {
			email: 'leandro@clftexteis.com',
			phone: '+351966229093',
			phoneDisplay: '+351 966 229 093'
		}
	},
	brand: {
		gold: '#866832',
		navy: '#00022D'
	},
	images: {
		logo: '/images/logo.jpeg',
		outside: '/images/outside.jpeg'
	}
} as const;
