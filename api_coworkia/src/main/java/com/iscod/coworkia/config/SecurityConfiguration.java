package com.iscod.coworkia.config;

import java.util.Base64;
import java.util.List;

import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import com.nimbusds.jose.jwk.source.ImmutableSecret;

@EnableWebSecurity
@EnableMethodSecurity(jsr250Enabled=true, prePostEnabled = true, securedEnabled = true)
@Configuration
public class SecurityConfiguration {
	
	@Value("${jwt.secret}")
	private String key;
	
	@Bean
	JwtEncoder jwtEncoder() {
		byte[] keyBytes = Base64.getDecoder().decode(key);
		return new NimbusJwtEncoder(new ImmutableSecret<>(keyBytes));
	}
	
	@Bean
	JwtDecoder jwtDecoder() {
		byte[] keyBytes = Base64.getDecoder().decode(key);
	    SecretKeySpec secretKey = new SecretKeySpec(keyBytes, "HmacSHA256");

	    return NimbusJwtDecoder.withSecretKey(secretKey)
	            .macAlgorithm(MacAlgorithm.HS256)
	            .build();
	}
	
	@Bean
	SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		
		//Autorise l'application web à communiquer avec  l'API
		return http
		        .cors(cors -> cors.configurationSource(request -> {
		            CorsConfiguration config = new CorsConfiguration();
		            config.setAllowedOrigins(List.of("http://localhost:4200"));
		            config.setAllowedMethods(List.of("*"));
		            config.setAllowedHeaders(List.of("*"));
		            return config;
		        }))
		        .csrf(csrf -> csrf.disable())
		 //Gestion des accès avec et sans authentification
		        .authorizeHttpRequests(auth -> {
		            auth.requestMatchers("/api/public/**").permitAll();
		            auth.requestMatchers("/api/users/**").hasAuthority("SCOPE_ROLE_ADMIN");
		            auth.requestMatchers("/api/roles/**").hasAuthority("SCOPE_ROLE_ADMIN");
		            auth.anyRequest().authenticated();
		        })
		        .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()))
		        .httpBasic(Customizer.withDefaults()).build();
	}
	
	@Bean
	BCryptPasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}
	
	@Bean
	AuthenticationManager authenticationManager(BCryptPasswordEncoder encoder, UserDetailsService userDetailsService, HttpSecurity http) {
		AuthenticationManagerBuilder authenticationManagerBuilder = http.getSharedObject(AuthenticationManagerBuilder.class);
		authenticationManagerBuilder.userDetailsService(userDetailsService).passwordEncoder(encoder);
		return authenticationManagerBuilder.build();
	}
	
}
