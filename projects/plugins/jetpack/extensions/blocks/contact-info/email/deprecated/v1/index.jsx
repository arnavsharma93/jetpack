import { useBlockProps } from '@wordpress/block-editor';
import { Fragment } from '@wordpress/element';
import { validate as emailValidatorValidate } from 'email-validator';

/**
 * Deprecation reason:
 *
 * The mailto: link of an email followed by punctuation included that punctuation.
 */

const renderEmail = inputText => {
	const explodedInput = inputText.split( /(\s+)/ ).map( ( email, i ) => {
		// Remove punctuation from the end of the email address.
		const emailToValidate = email.replace( /([.,/#!$%^&*;:{}=\-_`~()\][])+$/g, '' );
		if ( email.indexOf( '@' ) && emailValidatorValidate( emailToValidate ) ) {
			return email === emailToValidate ? (
				// Email.
				<a href={ `mailto:${ email }` } key={ i }>
					{ email }
				</a>
			) : (
				// Email with punctuation.
				<Fragment key={ i }>
					<a href={ `mailto:${ email }` } key={ i }>
						{ emailToValidate }
					</a>
					<Fragment>{ email.slice( -( email.length - emailToValidate.length ) ) }</Fragment>
				</Fragment>
			);
		}
		// Just a plain string.
		return <Fragment key={ i }>{ email }</Fragment>;
	} );
	return explodedInput;
};

export default {
	apiVersion: 3,
	attributes: {
		email: {
			type: 'string',
			default: '',
		},
	},
	save: ( { attributes: { email } } ) => {
		if ( ! email ) {
			return null;
		}

		const blockProps = useBlockProps.save();

		return <div { ...blockProps }>{ renderEmail( email ) }</div>;
	},
};
