import { Request } from 'express'
import { SessionMetadata } from '@/src/shared/types/session-metadata.types'
import { IS_DEV_ENV } from '@/src/shared/utils/is-dev.util'
import { lookup } from 'geoip-lite'
import * as countries from 'i18n-iso-countries'

import DeviceDetector = require('device-detector-js')

countries.registerLocale(require('i18n-iso-countries/langs/en.json'))

export function getSessionMetadata(
	req: Request,
	userAgent: string
): SessionMetadata {
	const currentUserIp =
		(Array.isArray(req.headers['cf-connecting-ip'])
			? req.headers['cf-connecting-ip'][0]
			: req.headers['cf-connecting-ip']) ||
		(typeof req.headers['x-forwarded-for'] === 'string'
			? req.headers['x-forwarded-for'].split(',')[0]
			: req.ip)

	const ip = IS_DEV_ENV ? '173.166.164.121' : currentUserIp

	const device = new DeviceDetector().parse(userAgent)

	const location = lookup(ip!)
	const country = location?.country || ''

	return {
		location: {
			country: countries.getName(country, 'en') || 'Страна неизвестна',
			city: location?.city || 'Город неизвестен',
			latitude: location?.ll[0] || 0,
			longitude: location?.ll[1] || 0
		},
		device: {
			browser: device?.client?.name || 'Браузер неизвестен',
			os: device?.os?.name || 'ОС неизвестна',
			type: device?.device?.type || 'Тип устройства неизвестен'
		},
		ip: ip || 'IP-адрес неопределен'
	}
}
