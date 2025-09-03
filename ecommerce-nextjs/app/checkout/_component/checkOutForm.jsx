'use client'
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { useContext, useState } from 'react';
import {useApiCartItemsContext} from "../../_context/apiCartItemsContext"
import { useUser } from '@clerk/nextjs';
import OrderApi from '../../_utils/OrderApis'
import CartApi from '../../_utils/cartApi';
const CheckoutForm = ({ amount }) => {
    const {apiCartItems, setapiCartItems } = useApiCartItemsContext();
	const { user } = useUser()
	const stripe = useStripe();
	const elements = useElements();
	const [loading, setLoading] = useState(false);
	const [errormessage, setErrorMessage] = useState()
	const handleSubmit = async (event) => {
		// We don't want to let default form submission happen here,
		// which would refresh the page.
		event.preventDefault();

		if (!stripe || !elements) {
			// Stripe.js hasn't yet loaded.
			// Make sure to disable form submission until Stripe.js has loaded.
			return;
		}
		const handleError = (error) => {
			setLoading(false)
			setErrorMessage(error.message)
		}
		// Create New Order
		createOrder();


		sendEmail();

		// Trigger form validation and wallet collection
		const { error: submitError } = await elements.submit();
		if (submitError) {
			handleError(submitError);
			return;
		}
		const res = await fetch('api/create-intent', {
			method: 'POST',
			body: JSON.stringify({
				amount: amount
			})
		})
		const clientSecret = await res.json()

		const result = await stripe.confirmPayment({
			//`Elements` instance that was used to create the Payment Element
			clientSecret,
			elements,
			confirmParams: {
				return_url: "http://localhost:3000/success-checkout",
			},
		});

		if (result.error) {
			// Show error to your customer (for example, payment details incomplete)
			console.log(result.error.message);
		} else {
			// Your customer will be redirected to your `return_url`. For some payment
			// methods like iDEAL, your customer will be redirected to an intermediate
			// site first to authorize the payment, then redirected to the `return_url`.
		}
	};
	const createOrder = () => {
		let productIds = [];
		apiCartItems.forEach(el => {
			productIds.push(el?.product?.documentId)
		})
		const data = {
			data: {
				email: user.primaryEmailAddress.emailAddress,
				username: user.fullName,
				amount,
				products: productIds
			}
		}
		OrderApi.createOrder(data).then((res) => {
			if (res) {
				apiCartItems.forEach(el => {
					CartApi.deleteCartItemById(el?.documentId).then(result => {

					})
				})
			}
		})
	}

  //===========send  email====
	const sendEmail = async () => {
		const res = await fetch('api/send', {
			method: 'POST',
			body: JSON.stringify({
				amount: amount,
				email: user.primaryEmailAddress.emailAddress,
				fullName: user.fullName
			})
		})
	}
    //===========send email========

	return (
		<form onSubmit={handleSubmit}>
			<div className='mx-32 md:mx-[320px] mt-12'><PaymentElement />
				<button className='m-auto p-2 mt-4 text-white rounded-md bg-teal-700 cursor-pointer hover:bg-teal-800'>Submit</button>
			</div>

		</form>
	);
};

export default CheckoutForm;