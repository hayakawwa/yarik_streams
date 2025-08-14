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

type DeletionTemplateProps = {
	domain: string
}

export function DeletionTemplate({ domain }: DeletionTemplateProps) {
	const registerLink = `${domain}/account/create`

	return (
		<Html>
			<Head />
			<Preview>Аккаунт удален</Preview>
			<Tailwind>
				<Body className='max-w-2xl mx-auto p-6 bg-slate-50'>
					<Section className='text-center mb-8'>
						<Heading className='text-2xl text-base text-black mt-2'>
							Ваш аккаунт был полностью удален
						</Heading>
						<Text className='text-base text-black mt-2'>
							Ваш аккаунт был полностью стерт из базы данных сервиса. Все ваши
							данные и информация были удалены безвозвратно
						</Text>
					</Section>
					<Section className='bg-white text-black text-center rounded-lg shadow-md p-6 mb-4'>
						<Text className='text-base text-black mt-2'>
							Вы больше не будете получать уведомления в Telegram и на почту
						</Text>
						<Text className='text-base text-black mt-2'>
							Если вы захотите вернуться к нам, вы можете зарегистрироваться по
							ссылке:
						</Text>
						<Link
							href={registerLink}
							className='inline-flex justify-center items-center rounded-md text-sm font-medium text-white bg-[#18B9AE] px-5 py-2'
						>
							Регистрация
						</Link>
					</Section>
				</Body>
			</Tailwind>
		</Html>
	)
}
