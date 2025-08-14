import * as React from 'react'
import { Html } from '@react-email/html'
import {
	Body,
	Head,
	Heading,
	Link,
	Preview,
	Section,
	Tailwind,
	Text
} from '@react-email/components'
import { SessionMetadata } from '@/src/shared/types/session-metadata.types'

type VerificationTemplateProps = {
	domain: string
	token: string
	metadata: SessionMetadata
}

export function PasswordRecoveryTemplate(props: VerificationTemplateProps) {
	const { domain, token, metadata } = props

	const resetLink = `${domain}/account/recovery/${token}`

	return (
		<Html>
			<Head />
			<Preview>Восстановление пароля</Preview>
			<Tailwind>
				<Body className='max-w-2xl mx-auto p-6 bg-slate-50'>
					<Section className='text-center mb-8'>
						<Heading className='text-3xl text-black font-bold'>
							Восстановление пароля
						</Heading>
						<Text className='text-base text-black'>
							Для того, чтобы сбросить текущий пароль, перейдите по ссылке:
						</Text>
						<Link
							href={resetLink}
							className='inline-flex justify-center items-center rounded-md text-sm font-medium text-white bg-[#18B9AE] px-5 py-2'
						>
							Сбросить пароль
						</Link>
					</Section>
					<Section className='bg-gray-100 ronded-lg p-6 mb-6'>
						<Heading className='text-xl font-semibold text-[#18B9AE]'>
							Информация о запросе:
						</Heading>
						<ul className='list-disc list-inside mt-2 text-black'>
							<li>
								🌎 Расположение: {metadata.location.country},{' '}
								{metadata.location.city}
							</li>
							<li>📱 Операционная система: {metadata.device.os}</li>
							<li>🌐 Браузер: {metadata.device.browser}</li>
							<li>💻 IP-адрес: {metadata.ip}</li>
						</ul>
						<Text className='text-gray-600 mt-2'>
							Если вы не запрашивали восстановление пароля, просто
							проигнорируйте это сообщение.
						</Text>
					</Section>
					<Section className='text-center mt-8'>
						<Text className='text-gray-600'>
							Если у вас возникли проблемы, обращайтесь на почту{' '}
							<Link
								href='mailto:support@rlabzin.store'
								className='text-[#18B9AE] underline'
							>
								support@rlabzin.store
							</Link>
						</Text>
					</Section>
				</Body>
			</Tailwind>
		</Html>
	)
}
