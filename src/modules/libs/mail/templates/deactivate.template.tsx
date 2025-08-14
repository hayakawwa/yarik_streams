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

type DeactivateTemplateProps = {
	token: string
	metadata: SessionMetadata
}

export function DeactivateTemplate(props: DeactivateTemplateProps) {
	const { token, metadata } = props

	return (
		<Html>
			<Head />
			<Preview>Деактивация аккаунта</Preview>
			<Tailwind>
				<Body className='max-w-2xl mx-auto p-6 bg-slate-50'>
					<Section className='text-center mb-8'>
						<Heading className='text-3xl text-black font-bold'>
							Запрос на деактивацию аккаунта
						</Heading>
						<Text className='text-base text-black mt-2'>
							Вы инициировали процесс деакцтивации вашего аккаунта на платформе
							<br />
							<b>«Очень крутая платформа»</b>
						</Text>
					</Section>
					<Section className='bg-gray-100 ronded-lg p-6 text-center mb-6'>
						<Heading className='text-2xl text-black font-semibold'>
							Код подтверждения
						</Heading>
						<Heading className='text-3xl text-black font-semibold'>
							{token}
						</Heading>
						<Text>Этот код действителен в течение 5 минут</Text>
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
