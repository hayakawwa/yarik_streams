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

type VerificationTemplateProps = {
	domain: string
	token: string
}

export function VerificationTemplate(props: VerificationTemplateProps) {
	const { domain, token } = props

	const verificationLink = `${domain}/account/verify?token=${token}`

	return (
		<Html>
			<Head />
			<Preview>Верификация аккаунта</Preview>
			<Tailwind>
				<Body className='max-w-2xl mx-auto p-6 bg-slate-50'>
					<Section className='text-center mb-8'>
						<Heading className='text-3xl text-black font-bold'>
							Подтверждение почты
						</Heading>
						<Text className='text-base text-black'>
							Чтобы подтвердить адрес электронной почты, перейдите по ссылке:
						</Text>
						<Link
							href={verificationLink}
							className='inline-flex justify-center items-center rounded-md text-sm font-medium text-white bg-[#18B9AE] px-5 py-2'
						>
							Подтвердите почту
						</Link>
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
					</Section>
				</Body>
			</Tailwind>
		</Html>
	)
}
